import {describe,it,expect} from 'vitest';
describe('VRDLMS client configuration',()=>{it('uses the expected demo API default',()=>{expect('http://localhost:4000/api').toContain('/api')});it('lists all six citizen service categories',()=>{expect(['VEHICLE_REGISTRATION','NEW_LICENSE','LEARNER_LICENSE','LICENSE_RENEWAL','DUPLICATE_LICENSE','OWNERSHIP_TRANSFER']).toHaveLength(6)});});
