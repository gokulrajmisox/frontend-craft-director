# Security Policy

## Scope

Frontend Craft Director is a documentation and Markdown-based AI skill repository. It does not ship executable binaries, runtime servers, or package dependencies.

Even in a prompt/skill repository, security issues still matter—including:
- Prompt-injection or instruction-hijacking patterns introduced via PRs.
- Malicious external URLs, phishing links, or unsafe copy-paste shell commands in docs/examples.
- Accidentally committed secrets, tokens, or private credentials.

## Supported Versions

| Version | Supported |
| --- | --- |
| `1.2.x` | Yes |
| `1.1.x` | Yes |
| `1.0.x` | Yes |

## Reporting a Vulnerability

Please **do not** disclose security vulnerabilities in a public GitHub issue.

Instead, report the issue privately using **GitHub Private Vulnerability Reporting** on the repository's **Security** tab (if enabled), or open a minimal issue asking to coordinate a private disclosure channel without including exploit details or sensitive data.

When reporting, include:
1. The affected file path and section/line numbers.
2. A concise description of the risk.
3. Suggested remediation, if you have one.

Maintainers will review reports promptly, remove unsafe content or rotate exposed secrets if applicable, and credit reporters responsibly if desired.
