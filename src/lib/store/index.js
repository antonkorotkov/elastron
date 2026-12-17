import { createStoreon } from 'storeon'
import { storeonDevtools } from 'storeon/devtools'

import { app } from './app'
import { server } from './serverInfo'
import { connection } from './connection'
import { notifications } from './notifications'
import { search } from './search'
import { tableConfigs } from './tableConfigs'
import { indices } from './elasticsearch/indices'
import { allocation } from './elasticsearch/allocation'
import { shards } from './elasticsearch/shards'
import { connections } from './connections'
import { index } from './elasticsearch/index'
import { mappings } from './elasticsearch/mappings'
import { monitoring } from './elasticsearch/monitoring'
import { playground } from './playground'
import { updater } from './updater'
import { analytics } from './analytics'
import { aiSettings } from './aiSettings'
import { assistant } from './assistant'
import { securityIdentity } from './elasticsearch/securityIdentity'
import { securityUsers } from './elasticsearch/securityUsers'
import { securityRoles } from './elasticsearch/securityRoles'
import { securityApiKeys } from './elasticsearch/securityApiKeys'
import { securityRoleMappings } from './elasticsearch/securityRoleMappings'


export const store = createStoreon([
	app,
	server,
	connections,
	connection,
	notifications,
	search,
	tableConfigs,
	indices,
	allocation,
	shards,
	index,
	mappings,
	monitoring,
	playground,
	updater,
	analytics,
	aiSettings,
	assistant,
	securityIdentity,
	securityUsers,
	securityRoles,
	securityApiKeys,
	securityRoleMappings,
	storeonDevtools
])


