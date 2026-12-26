// Comproba que o JavaScript en liña de index.html compila despois de cada edición.
// Non executa nada: só compila (vm.Script). Se hai un erro, sae con código 2
// para que Claude Code llo mostre ao axente e o arranxe.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import vm from 'node:vm';

let entrada = '';
for await (const anaco of process.stdin) entrada += anaco;
let ruta;
try { ruta = JSON.parse(entrada)?.tool_input?.file_path; } catch { process.exit(0); }
if (!ruta || basename(ruta) !== 'index.html') process.exit(0);

const html = readFileSync(ruta, 'utf8');
const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
const erros = [];
let m;
while ((m = re.exec(html))) {
  const attrs = m[1] || '';
  if (/\bsrc\s*=/i.test(attrs)) continue;
  const tipo = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
  if (tipo && !/^(text\/javascript|module)$/i.test(tipo)) continue;
  const inicio = m.index + m[0].indexOf('>') + 1;
  const liña = html.slice(0, inicio).split('\n').length - 1;
  try {
    new vm.Script(m[2], { filename: basename(ruta), lineOffset: liña });
  } catch (e) {
    const onde = (e.stack || '').split('\n')[0];
    erros.push(`${onde}\n${e.name}: ${e.message}`);
  }
}
if (erros.length) {
  console.error('O JavaScript de index.html non compila; a app non abriría:\n' + erros.join('\n\n'));
  process.exit(2);
}
