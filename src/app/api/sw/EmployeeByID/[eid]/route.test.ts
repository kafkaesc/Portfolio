/**
 * @jest-environment node
 */
import { GET } from './route';

async function get(eid: string) {
	const res = await GET(
		new Request(`http://localhost/api/sw/EmployeeByID/${eid}`),
		{ params: Promise.resolve({ eid }) },
	);
	return { status: res.status, body: await res.json() };
}

it('Finds an employee by EID', async () => {
	expect(await get('0925')).toEqual({
		status: 200,
		body: {
			eid: '0925',
			firstName: 'Luke',
			lastName: 'Skywalker',
			homeAddress: '3787 Hamill Dr, Tatooine',
			email: 'lskywalker@starwars.com',
		},
	});
});

it('Finds an employee with no last name', async () => {
	expect(await get('0519')).toEqual({
		status: 200,
		body: {
			eid: '0519',
			firstName: 'Chewbacca',
			lastName: null,
			homeAddress: '6396 Mayhew Rd, Kashyyyk',
			email: 'chewbacca@starwars.com',
		},
	});
});

it('Requires the leading zeros in an EID', async () => {
	expect((await get('925')).status).toBe(404);
});

it('Does not find employees by name', async () => {
	expect((await get('Luke-Skywalker')).status).toBe(404);
});

it('Returns 404 for an unknown EID', async () => {
	expect(await get('9999')).toEqual({
		status: 404,
		body: { error: "No employee found with EID '9999'" },
	});
});
