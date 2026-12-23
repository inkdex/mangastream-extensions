// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "Thunderscans";
pbConfig.description = "Extension that pulls content from en-thunderscans.com.";
pbConfig.version = customVersion({ increasePrerelease: 5 });

export default pbConfig;
