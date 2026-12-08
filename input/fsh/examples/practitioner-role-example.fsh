Instance: PractitionerRoleExample1
InstanceOf: SEBasePractitionerRole
Title: "PractitionerRoleExample1"
Description: "PractitionerRole example: PractitionerExample1 working as a midwife at Organization1"
Usage: #example
* id = "PractitionerRoleExample1"
* identifier[hsaid].value = "SE2321000131-P000000123458"
* active = true
* practitioner = Reference(PractitionerExample1)
* organization = Reference(Organization1)
* code.coding[skr-yrke] = $SCT#309453006 // "barnmorska"
