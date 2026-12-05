/*
 * JuanFi Lite v8 - Portal Configuration (Editable)
 * Proprietary Freeware - All Rights Reserved (see LICENSE.txt)
 * You may edit this file to configure your own MikroTik / JuanFi deployment.
 */

// -------------------- Branding & Announcement --------------------
var brandtitle = "PISOWIFI";
var EnableAnnouncement = true;
var annoucement = "Welcome! Tap INSERT COIN first before dropping coins. Please wait until connected and screenshot your voucher code.";

// -------------------- Vendo / NodeMCU Connection --------------------
// Default IP of your JuanFi NodeMCU / ESP board
var vendorIpAddress = "10.0.0.2";

// Multi-Vendo Settings
var isMultiVendo = false;
// 0 = Customer selects vendo from popup list
// 1 = Auto-select by MikroTik Hotspot Server Address
// 2 = Auto-select by MikroTik Interface Name
var multiVendoOption = 0;
// If true (Option 0), tapping a vendo opens Insert Coin immediately
var InsertCoinDirect = true;
var multiVendoAddresses = [
	{ vendoName: "Vendo 1 - Main", vendoIp: "10.0.0.2", hotspotAddress: "10.0.0.1", interfaceName: "bridge-hotspot" },
	{ vendoName: "Vendo 2 - Sub",  vendoIp: "10.0.0.3", hotspotAddress: "10.0.1.1", interfaceName: "vlan-vendo2" }
];

// -------------------- Authentication & Session Options --------------------
// 0 = Blank password (username only) | 1 = Voucher code used as both username & password
var loginOption = 0;
// Use device MAC address (without colons) as voucher code
var macAsVoucherCode = true;
// Lock manual voucher text input box
var disableVoucherInput = false;
// Show remaining data quota (enable only if using data-capped promos)
var dataRateOption = false;
// Show Pause Time and Extend Time buttons on status page
var showPauseTime = true;
var showExtendTimeButton = true;
// Enable Convert Unused Voucher input inside Insert Coin modal
var ConvertUnusedVoucher = false;

// Voucher prefix behavior rules (case-insensitive)
var noExtend =  ['NE', 'ne', 'Ne', 'nE'];  // Cannot extend time
var noPause =   ['NP', 'np', 'Np', 'nP'];  // Cannot pause time
var noExpause = ['XP', 'xp', 'Xp', 'xP'];  // Cannot extend or pause

// -------------------- Coinslot Reset Button (Disabled in Public v8) --------------------
// User-facing coinslot reset button is removed from the public v8 UI.
// Keep these defaults untouched for core compatibility.
var showRestartButton = false;
var restartToken = "";

// -------------------- Optional Telegram Admin Alerts --------------------
// NOTE: config.js is readable by connected clients; use a dedicated bot if enabled
// and whitelist *telegram.org* in MikroTik Hotspot Walled Garden.
var EnableTelegram = false;
var CoinDropNotify = true;
var telegramToken = "-";
var telechatId = "-";
