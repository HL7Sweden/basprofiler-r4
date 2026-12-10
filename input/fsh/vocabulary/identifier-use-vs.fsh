ValueSet: SEBaseOfficialIdentifierUseVS
Title: "SE ValueSet for identifier use of official identifiers"
Description: "Identifier uses for a national identifier issued by an authority, such as a personnummer or samordningsnummer: official for the current number and old for an earlier one."
* ^status = #active
* ^experimental = false
* $identifier-use#official "Official"
* $identifier-use#old "Old"

ValueSet: SEBaseTemporaryIdentifierUseVS
Title: "SE ValueSet for identifier use of temporary identifiers"
Description: "Identifier uses for a temporary identifier, such as a nationellt reservnummer: temp for the current number and old for an earlier one."
* ^status = #active
* ^experimental = false
* $identifier-use#temp "Temp"
* $identifier-use#old "Old"
