# Contributing to aic.json

Thanks for your interest in contributing to the aic.json standard. This is a community-driven project and contributions are welcome.

## Ways to contribute

### Report issues
- Ambiguities or gaps in the specification
- Validation edge cases
- Documentation improvements
- Real-world adoption feedback

### Propose spec changes
1. Open an issue describing the problem and proposed solution
2. Discuss with maintainers and community
3. Submit a pull request with spec changes and updated examples
4. Changes to required fields or breaking changes require broader consensus

### Add examples
- Real-world aic.json manifests from your site
- Examples should be complete and realistic
- Place in `examples/` with a descriptive filename (e.g., `aic-yoursite.json`)

### Improve tooling
- Validator improvements
- Generator enhancements
- Language-specific libraries
- Tooling is licensed under Apache-2.0

## Spec change process

1. **Minor clarifications**: Direct PR, quick review
2. **New optional fields**: Issue discussion, then PR with spec update + example update
3. **New required fields or breaking changes**: RFC-style issue, community feedback period, maintainer approval
4. **Version bumps**: Major changes increment the spec version (e.g., 2.0.0 to 3.0.0)

## Style guide

- Spec text should be clear, concise, and example-driven
- Field names use snake_case
- JSON examples should be realistic, not lorem-ipsum
- Every new field needs: description, type, required/optional status, and an example

## Code of conduct

Be respectful, constructive, and assume good intent. We're building an open standard together.

## License

By contributing, you agree that:
- Spec text contributions are licensed under CC-BY-4.0
- Code and tooling contributions are licensed under Apache-2.0
