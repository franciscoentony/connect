import { NextResponse } from "next/server";
import { query } from "infra/database";
import type { QueryResult } from "pg";
export async function GET() {
  // Com vários comandos numa só consulta, o pg devolve uma lista de resultados
  // (o tipo do pg só descreve o caso de um comando).
  const [postgresVersionResult, dataBaseStateResult, maxConnectionsResult] =
    (await query(
      "SHOW server_version; SELECT pid, query, state FROM pg_stat_activity; SHOW max_connections",
    )) as unknown as QueryResult[];

  const databaseVersionValue = postgresVersionResult.rows[0].server_version;
  const maxConnectionValue = maxConnectionsResult.rows[0].max_connections;

  const updated_at = new Date().toISOString();

  return NextResponse.json({
    status: 200,
    updated_at: updated_at,
    dependencies: {
      database: {
        status: dataBaseStateResult.rows[2].state,
        sgbd: "PostgreSQL",
        version: parseFloat(databaseVersionValue),
        max_connections: parseInt(maxConnectionValue),
      },
    },
  });
}
