// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { ContentRating } from "@paperback/types";

import { MangaStreamGeneric } from "../generic/main";
import pbconfig from "./pbconfig";

const DOMAIN_NAME: string = "https://hentai20.io";

class Hentai20Extension extends MangaStreamGeneric {
  domain = DOMAIN_NAME;
  name = pbconfig.name;

  contentRating: ContentRating = pbconfig.contentRating;
}

export const Hentai20 = new Hentai20Extension();
