import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const walk = (directory) =>
  readdirSync(directory).flatMap((entry) => {
    const fullPath = join(directory, entry);
    return statSync(fullPath).isDirectory() ? walk(fullPath) : [fullPath];
  });

const htmlFiles = walk(projectRoot).filter((file) => extname(file) === ".html");
const isExternal = (value) => /^(?:[a-z]+:|#|\/\/)/i.test(value);

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const fileLabel = relative(projectRoot, file);

  const requiredPatterns = [
    [/<html[^>]+lang="pt-BR"/i, "atributo lang=pt-BR"],
    [/<meta[^>]+name="viewport"/i, "meta viewport"],
    [/<title>[^<]+<\/title>/i, "title"],
    [/<meta[^>]+name="description"/i, "meta description"],
    [/<h1(?:\s|>)/i, "heading h1"],
  ];

  for (const [pattern, label] of requiredPatterns) {
    if (!pattern.test(html)) errors.push(`${fileLabel}: falta ${label}`);
  }

  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
  if (h1Count !== 1) errors.push(`${fileLabel}: esperado 1 h1, encontrado ${h1Count}`);

  const forbiddenPublicContent = [
    /conte[uú]do demonstrativo/i,
    /publica[cç][aã]o [eé] demonstrativa/i,
    /lorem ipsum/i,
    /placeholder/i,
    /ambiente de teste/i,
  ];

  forbiddenPublicContent.forEach((pattern) => {
    if (pattern.test(html)) {
      errors.push(`${fileLabel}: contém texto público provisório (${pattern.source})`);
    }
  });

  if (/\shref="#"/i.test(html)) errors.push(`${fileLabel}: contém href vazio (#)`);

  const imageTags = html.match(/<img\b[^>]*>/gi) || [];
  imageTags.forEach((tag, index) => {
    if (!/\salt="[^"]*"/i.test(tag)) {
      errors.push(`${fileLabel}: imagem ${index + 1} sem atributo alt`);
    }
  });

  if (fileLabel !== "404.html" && !/<link[^>]+rel="canonical"/i.test(html)) {
    errors.push(`${fileLabel}: falta canonical`);
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/gi)].map((match) => match[1]);
  const repeatedIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (repeatedIds.length) {
    errors.push(`${fileLabel}: IDs repetidos (${[...new Set(repeatedIds)].join(", ")})`);
  }

  const references = [...html.matchAll(/\s(?:href|src)="([^"]+)"/gi)].map(
    (match) => match[1],
  );

  for (const reference of references) {
    if (isExternal(reference)) continue;

    const pathOnly = decodeURIComponent(reference.split("#")[0].split("?")[0]);
    if (!pathOnly) continue;

    const target = resolve(dirname(file), pathOnly);
    if (!existsSync(target)) errors.push(`${fileLabel}: caminho inexistente ${reference}`);
  }
}

if (!existsSync(join(projectRoot, "CNAME"))) errors.push("falta o arquivo CNAME");
if (!existsSync(join(projectRoot, "sitemap.xml"))) errors.push("falta o sitemap.xml");

if (errors.length) {
  console.error("Validação encontrou problemas:\n");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Site validado: ${htmlFiles.length} páginas HTML e todos os caminhos locais estão corretos.`);
}
