-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Tarefa" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "dataInicio" TEXT NOT NULL,
    "horaInicio" TEXT NOT NULL DEFAULT '09:00',
    "tempoEstimado" REAL NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDENTE',
    "criadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" DATETIME NOT NULL
);
INSERT INTO "new_Tarefa" ("atualizadoEm", "criadoEm", "dataInicio", "descricao", "id", "nome", "status", "tempoEstimado") SELECT "atualizadoEm", "criadoEm", "dataInicio", "descricao", "id", "nome", "status", "tempoEstimado" FROM "Tarefa";
DROP TABLE "Tarefa";
ALTER TABLE "new_Tarefa" RENAME TO "Tarefa";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
