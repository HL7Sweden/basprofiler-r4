Instance: ForskrivarkodNS
InstanceOf: NamingSystem
Title: "Förskrivarkod NamingSystem"
Usage: #definition
Description: "NamingSystem for the Swedish personal prescriber code (förskrivarkod), issued by Socialstyrelsen to health professionals who are allowed to prescribe medicines."

* name = "ForskrivarkodNS"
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
* responsible = "Socialstyrelsen"
* usage = "A personal förskrivarkod has 7 digits."

* uniqueId[+]
  * type = #oid
  * value = "1.2.752.116.3.1.2"
  * preferred = true
