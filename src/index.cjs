'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	readResidentCard: { path: "/rest/ocr_identi1", method: "POST" },
	readDriverLicense: { path: "/rest/ocr_identi2", method: "POST" },
};

/** 주민등록증 항목 추출 */
function readResidentCard(input, options) {
	return request(OPS.readResidentCard, input, options);
}

/** 운전면허증 항목 추출 */
function readDriverLicense(input, options) {
	return request(OPS.readDriverLicense, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		readResidentCard: bind(readResidentCard),
		readDriverLicense: bind(readDriverLicense),
	};
}

module.exports = readResidentCard;
module.exports.default = readResidentCard;
Object.assign(module.exports, { readResidentCard, readDriverLicense, createClient, ApickError });
