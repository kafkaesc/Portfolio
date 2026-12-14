import { findEmployeeById } from '../../employees';

// GET /api/sw/EmployeeByID/0925
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ eid: string }> },
) {
	const { eid } = await params;
	const employee = findEmployeeById(eid);
	if (!employee) {
		return Response.json(
			{ error: `No employee found with EID '${eid}'` },
			{ status: 404 },
		);
	}
	return Response.json(employee);
}
