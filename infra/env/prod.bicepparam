using '../main.bicep'

param env = 'prod'
// Static Web Apps is global; this only places its metadata. West Europe refused new sites for this subscription.
param location = 'eastus2'
param sku = 'Free'
// Left empty until the site has been looked at on its own address (docs/deployment.md). Then www.thaluwe.co.za.
param customDomain = ''
