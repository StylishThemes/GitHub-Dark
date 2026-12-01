import {base} from "stylelint-config-silverwind";

export default base({
  rules: {
    "at-rule-no-vendor-prefix": null,
    "declaration-property-value-no-unknown": [true, {ignoreProperties: {"/./": ["/\\/\\*\\[\\[/"]}}],
    "selector-no-deprecated": [true, {ignoreSelectors: ["tt"]}],
  },
});
