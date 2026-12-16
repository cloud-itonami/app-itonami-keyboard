<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-keyboard — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-keyboard-v1`
- **Display Name**: KB-SPLIT Ergonomic Split Keyboard Design Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kbSplitErgonomicDesignToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kbSplitErgonomicDesignToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProductSku` (PK: `entityId`) — A stock-keeping unit representing a sellable configuration of the KB-SPLIT keyboard, including layout variant, switch type, and certification scope.
- `HardwareComponent` (PK: `entityId`) — An individual BOM line item — a physical part used in the KB-SPLIT assembly, such as a microcontroller, switch, or PCB.
- `CertificationRecord` (PK: `entityId`) — A regulatory or standards-body certification (PSE, FCC Part 15, CE, FIDO Alliance L1) associated with a product SKU.
- `ManufacturingProcess` (PK: `entityId`) — A discrete stage in the KB-SPLIT production line, from PCB reflow through final assembly and quality inspection.
- `DesignDocument` (PK: `entityId`) — An authoritative design artifact — mechanism diagrams, USB topology specs, BOM sheets, or ergonomic split layout specifications.
- `AppviewDeployment` (PK: `entityId`) — A deployed Cloudflare Worker instance serving the KB-SPLIT appview UI (shadow-cljs + reagent + kotoba-ui) with MCP router relay.
