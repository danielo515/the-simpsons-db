import { Effect } from "effect"
import { Episode } from "../entities/episode.js"

export class EpisodeService extends Effect.Service<EpisodeService>()("@simpsons-db/domain/EpisodeService", {
  accessors: true,
  effect: Effect.gen(function*() {
    const findAll = Effect.fn("EpisodeService.findAll")(function*() {
      return [] as ReadonlyArray<Episode>
    })

    const findById = Effect.fn("EpisodeService.findById")(function*(_id: string) {
      return null as Episode | null
    })

    const create = Effect.fn("EpisodeService.create")(function*(episode: Episode) {
      return episode
    })

    const update = Effect.fn("EpisodeService.update")(function*(_id: string, _episode: Partial<Episode>) {
      return null as Episode | null
    })

    const remove = Effect.fn("EpisodeService.delete")(function*(_id: string) {
      return false
    })

    return {
      findAll,
      findById,
      create,
      update,
      delete: remove
    } as const
  })
}) {}

export const EpisodeServiceLive = EpisodeService.Default
