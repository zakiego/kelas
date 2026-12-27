import * as language from "sugar-high/lang/sql"
import { gradeSql } from "./grade-sql"
import { explainSql } from "./sql-errors"
import { formatSql } from "./sql-format"
import { sqlState, warmSql, watchSql } from "./sql-runner"
import { suggestSql } from "./suggest-sql"

// Everything the app needs for SQL steps. It comes with the file of a path that has
// them (scripts/lessons/build.ts), so other pages don't download it.
export const sqlKit = {
  language,
  explain: explainSql,
  format: formatSql,
  grade: gradeSql,
  state: sqlState,
  suggest: suggestSql,
  warm: warmSql,
  watch: watchSql,
}
