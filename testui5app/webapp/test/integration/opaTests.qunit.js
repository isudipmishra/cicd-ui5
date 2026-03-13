/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["testui5app/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
