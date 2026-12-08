Instance: HsaIdNS
InstanceOf: NamingSystem
Title: "HSA-id NamingSystem"
Usage: #definition
Description: "NamingSystem for HSA-id, the identifier of persons, organizations, units and functions in the HSA catalogue (Hälso- och sjukvårdens adressregister), managed by Inera."

* name = "HsaIdNS"
* status = #active
* kind = #identifier
* date = "2026-12-08"
* publisher = "HL7 Sweden"
* contact[+]
  * name = "HL7 Sweden"
  * telecom[+]
    * system = #email
    * value = "info@hl7.se"
    * use = #work
* responsible = "Inera"
* usage = "One system for every kind of HSA object. The element that holds the identifier tells which kind of object it refers to."

* uniqueId[+]
  * type = #oid
  * value = "1.2.752.29.4.19"
  * preferred = true

* uniqueId[+]
  * type = #oid
  * value = "1.2.752.129.2.1.4.1"
  * preferred = false
  * comment = "Older HSA-id OID from the CeHis era, common in RIV TA service contracts."
