// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "Rage Scans";
pbConfig.description = "Extension that pulls content from ragescans.com.";
pbConfig.version = customVersion({ increasePrerelease: -4 });

export default pbConfig;
