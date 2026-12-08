const test = require(`node:test`);
const assert = require(`node:assert/strict`);
const store = require(`../data/store`);

test(`addEmployee creates a record`, () => {
  store.clearAllData();
  const emp = store.addEmployee({ firstName: `Test`, lastName: `User`, email: `test@example.com`, status: `ACTIVE` });
  assert.ok(emp && emp.id);
  assert.match(emp.employeeId, /^EMP/);
  assert.equal(emp.firstName, `Test`);
});

test(`getEmployeeById and deleteEmployee work`, () => {
  store.clearAllData();
  const emp = store.addEmployee({ firstName: `Ada`, lastName: `Lovelace`, email: `ada@example.com` });
  assert.equal(store.getEmployeeById(emp.id).email, `ada@example.com`);
  assert.equal(store.deleteEmployee(emp.id), true);
  assert.equal(store.getEmployeeById(emp.id), null);
});

test(`addLeave creates a pending leave`, () => {
  store.clearAllData();
  const emp = store.addEmployee({ firstName: `Grace`, lastName: `Hopper`, email: `grace@example.com` });
  const leave = store.addLeave({ employeeId: emp.id, leaveType: `ANNUAL`, startDate: `2026-09-01`, endDate: `2026-09-05`, days: 5, reason: `Vacation` });
  assert.ok(leave.id);
  assert.equal(leave.status, `PENDING`);
});
