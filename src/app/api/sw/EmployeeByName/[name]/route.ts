import { findEmployeeByName } from '../../employees';

// GET /api/sw/EmployeeByName/Luke-Skywalker
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ name: string }> },
) {
	const { name } = await params;
	const employee = findEmployeeByName(name);
	if (!employee) {
		return Response.json(
			{ error: `No employee found named '${name}'` },
			{ status: 404 },
		);
	}
	return Response.json(employee);
}
