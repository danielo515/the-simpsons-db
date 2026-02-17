import { Schema } from "effect"

export class DatabaseError extends Schema.TaggedError<DatabaseError>()("DatabaseError", {
  message: Schema.optional(Schema.String),
  cause: Schema.Unknown,
  operation: Schema.String
}) {}

export class NotFoundError extends Schema.TaggedError<NotFoundError>()("NotFoundError", {
  message: Schema.optional(Schema.String),
  cause: Schema.optional(Schema.Unknown),
  entity: Schema.String,
  id: Schema.optional(Schema.String),
  filePath: Schema.optional(Schema.String),
  checksum: Schema.optional(Schema.String),
  episodeId: Schema.optional(Schema.String),
  timestamp: Schema.optional(Schema.Number),
  source: Schema.optional(Schema.String),
  externalId: Schema.optional(Schema.String),
  season: Schema.optional(Schema.Number),
  episodeNumber: Schema.optional(Schema.Number),
  imdbId: Schema.optional(Schema.String),
  tmdbId: Schema.optional(Schema.Number),
  tvmazeId: Schema.optional(Schema.Number)
}) {}
