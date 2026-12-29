import { Plugin } from 'obsidian';
import { processIndentedCode } from './indentation';

export default class CopyIndentedCodeBlocksPlugin extends Plugin {
	async onload() {
		this.registerDomEvent(document, 'click', (evt: MouseEvent) => {
			const target = evt.target as HTMLElement;

			// Check for various copy button selectors that Obsidian might use
			const isCopyButton = target.matches('.copy-code-button') ||
								target.closest('.copy-code-button') ||
								target.matches('.clickable-icon') ||
								target.closest('.clickable-icon') ||
								target.matches('.code-block-flair') ||
								target.closest('.code-block-flair') ||
								(typeof target.className === 'string' && target.className.includes('copy')) ||
								(target.parentElement && typeof target.parentElement.className === 'string' && target.parentElement.className.includes('copy'));

			if (isCopyButton) {
				this.handleCopyClick(evt);
			}
		});
	}

	private handleCopyClick(evt: MouseEvent) {
		const target = evt.target as HTMLElement;

		// Find the line that contains the copy button
		const currentLine = target.closest('.cm-line');

		if (!currentLine) {
			return;
		}

		// Check if this line is part of a code block
		const isCodeBlock = currentLine.classList.contains('HyperMD-codeblock');

		if (!isCodeBlock) {
			return;
		}

		// Find all consecutive lines that are part of this code block
		const codeLines: string[] = [];
		let currentElement = currentLine as Element;

		// Go backwards to find the start of the code block
		while (currentElement) {
			const prevElement = currentElement.previousElementSibling;
			if (!prevElement || !prevElement.classList.contains('HyperMD-codeblock')) {
				break;
			}
			currentElement = prevElement;
		}

		// Now collect all consecutive code block lines
		const startElement = currentElement;

		currentElement = startElement;
		let lineCount = 0;

		while (currentElement && currentElement.classList.contains('HyperMD-codeblock')) {
			const text = currentElement.textContent || '';
			codeLines.push(text);
			lineCount++;

			// Safety check to prevent infinite loops
			if (lineCount > 100) {
				break;
			}

			currentElement = currentElement.nextElementSibling as Element;
		}

		// Filter out the opening and closing backtick lines (first and last lines)
		// Keep all middle lines, even if they contain backticks
		const contentLines = codeLines.slice(1, -1); // Remove first and last lines

		const rawText = contentLines.join('\n');

		// Check if the code block is indented and calculate indentation
		const processedText = processIndentedCode(rawText);

		// Copy to clipboard
		navigator.clipboard.writeText(processedText);

		// Prevent default behavior
		evt.preventDefault();
		evt.stopPropagation();
	}
}
