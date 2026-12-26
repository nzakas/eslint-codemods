import { Linter } from 'eslint'

const linter = new Linter()

// All of these are removed in ESLint v10
linter.defineParser('babel-eslint', require('babel-eslint'))
linter.defineRule('my-rule', myRule)
linter.defineRules({ 'rule-a': ruleA, 'rule-b': ruleB })
const rules = linter.getRules()
new Linter().getRules()

// Normal method calls — must not be touched
linter.verify(code, config)
linter.verifyAndFix(code, config)

// This parameter shadows the Linter instance above
function register(linter) {
  linter.defineParser('custom', parser)
  linter.defineRule('custom', rule)
  linter.defineRules(rules)
  return linter.getRules()
}
