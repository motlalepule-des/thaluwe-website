// The public website's Static Web App for one environment (docs/deployment.md). The environment's foundation —
// resource group, API, worker, database, Key Vault — is the Commerce API repository's infra/main.bicep;
// this repository owns only its own site (hub: 11-devops/azure-deployment-guidelines.md § 1.5).
targetScope = 'resourceGroup'

@description('The website has one environment.')
@allowed(['prod'])
param env string

@description('Static Web Apps is a global service; this region holds only its metadata (South Africa is not offered).')
param location string = 'westeurope'

@description('Free for dev/test and the pilot; Standard when an SLA or more custom domains are needed.')
@allowed(['Free', 'Standard'])
param sku string = 'Free'

@description('The website\'s hostname. Empty until DNS has a CNAME to the default hostname (docs/deployment.md).')
param customDomain string = ''

param owner string = 'thaluwe-platform'

var tags = {
  workload: 'thaluwe'
  env: env
  component: 'website'
  repo: 'motlalepule-des/thaluwe-website'
  'managed-by': 'bicep'
  owner: owner
}

resource site 'Microsoft.Web/staticSites@2023-12-01' = {
  name: 'stapp-thaluwe-website-${env}'
  location: location
  tags: tags
  sku: {
    name: sku
    tier: sku
  }
  properties: {
    // Deployed from the workflow with the site's deployment token, never from a linked repository, and
    // never as a public preview of a pull request.
    stagingEnvironmentPolicy: 'Disabled'
    allowConfigFileUpdates: true
  }
}

// Validated by CNAME: create the record www.thaluwe.co.za → defaultHostname in the zone first.
resource domain 'Microsoft.Web/staticSites/customDomains@2023-12-01' = if (!empty(customDomain)) {
  parent: site
  name: empty(customDomain) ? 'unused' : customDomain
  properties: {}
}

output name string = site.name
output defaultHostname string = site.properties.defaultHostname
output origin string = 'https://${empty(customDomain) ? site.properties.defaultHostname : customDomain}'
