import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const a = Number(params.get("a"));
  const b = Number(params.get("b"));
  const operation = params.get("operation");

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return Response.json(
      { error: "Both a and b must be numbers" },
      { status: 400 }
    );
  }

  let result: number;
  switch (operation) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      result = a / b;
      break;
    default:
      return Response.json(
        { error: `Unknown operation: ${operation}` },
        { status: 400 }
      );
  }

  return Response.json({ a, b, operation, result });
}
