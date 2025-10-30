export class AppUser {
  id!                  : number
  enabled!             : boolean
  username!            : string
  name!                : string
  email!               : string
  serviceEmail1!       : string
  serviceEmail2!       : string
  distribParentName!   : string[]
  clearPassword?       : string
  clearPasswordCheck?  : string
  note!                : string
  profileId!           : number

  authList?            : string
  creationDate?        : string
  profileName?         : string
  tenantName?          : string
  serviceParentName?   : string
  distributorUserName? : string
  serviceUserName?     : string
  installationIdList?   : number[]
}
