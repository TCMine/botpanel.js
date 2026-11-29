import {
	defineConfig,
	globalIgnores,
} from 'eslint/config';

import globals from 'globals';
import tsParser from '@typescript-eslint/parser';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import js from '@eslint/js';

import {
	FlatCompat,
} from '@eslint/eslintrc';

const compat = new FlatCompat({
	recommendedConfig: js.configs.recommended,
	allConfig: js.configs.all
});

export default defineConfig([{
	languageOptions: {
		globals: {
			...globals.browser,
		},

		parser: tsParser,
		'ecmaVersion': 'latest',
		'sourceType': 'module',
		parserOptions: {},
	},

	extends: compat.extends('eslint:recommended', 'plugin:@typescript-eslint/recommended'),

	plugins: {
		'@typescript-eslint': typescriptEslint,
	},

	rules: {
		'indent': ['error', 'tab'],
		'linebreak-style': ['error', 'windows'],
		'quotes': ['error', 'single'],
		'semi': ['error', 'always'],
	},
}, globalIgnores(['dist/']), {
	languageOptions: {
		globals: {
			...globals.node,
		},

		'sourceType': 'script',
		parserOptions: {},
	},

	files: ['**/.eslintrc.{js,cjs}'],
}]);
