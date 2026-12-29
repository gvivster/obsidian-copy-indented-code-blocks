/** @param {string} text */
function processIndentedCode(text) {
	const lines = text.split('\n');

	// Find the minimum indentation level (excluding empty lines)
	let minIndent = Infinity;
	let hasIndentedLines = false;

	for (const line of lines) {
		if (line.trim() === '') continue;
		const indentMatch = line.match(/^(\s*)/);
		if (indentMatch && indentMatch[1].length > 0) {
			hasIndentedLines = true;
			minIndent = Math.min(minIndent, indentMatch[1].length);
		}
	}

	// If no indented lines found, return original text
	if (!hasIndentedLines || minIndent === Infinity || minIndent === 0) {
		return text;
	}

	// Check if ALL non-empty lines have at least the minimum indentation
	let allLinesHaveMinIndent = true;
	for (const line of lines) {
		if (line.trim() === '') continue;
		const indentMatch = line.match(/^(\s*)/);
		if (indentMatch && indentMatch[1].length < minIndent) {
			allLinesHaveMinIndent = false;
			break;
		}
	}

	if (!allLinesHaveMinIndent) {
		return text;
	}

	// Remove the common indentation from each line
	const processedLines = lines.map(line => {
		// split('\n') leaves the carriage return of CRLF lines in the string.
		if (line.trim() === '') return line.endsWith('\r') ? '\r' : '';
		return line.substring(minIndent);
	});

	return processedLines.join('\n');
}

module.exports = { processIndentedCode };
