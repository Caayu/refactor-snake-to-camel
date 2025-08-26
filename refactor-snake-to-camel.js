const { Project, SyntaxKind } = require("ts-morph");
const { camelCase } = require("lodash");

async function main() {
  const project = new Project({ tsConfigFilePath: "./tsconfig.json" });
  const sourceFiles = project.getSourceFiles("src/**/*.{ts,tsx}");

  function needsRefactor(name) {
    return name.includes("_");
  }

  for (const sourceFile of sourceFiles) {
    let modified = false;

    sourceFile.forEachDescendant((node) => {
      if (node.getKind() === SyntaxKind.Identifier) {
        const name = node.getText();
        if (needsRefactor(name)) {
          const newName = camelCase(name);
          try {
            node.rename(newName);
            modified = true;
          } catch {
            console.warn(`⚠️ Não consegui renomear "${name}" em ${sourceFile.getFilePath()}`);
          }
        }
      }
    });

    if (modified) {
      console.log(`✅ Atualizado: ${sourceFile.getFilePath()}`);
    }
  }

  await project.save();
  console.log("🚀 Refatoração concluída!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
