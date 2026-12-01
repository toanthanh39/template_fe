export const GET = (request: Request) => {
  const authorization = request.headers.get("authorization");
  const preview = authorization ? `${authorization.slice(0, 18)}…` : null;

  return Response.json({
    hasToken: Boolean(authorization),
    authorization: preview,
  });
};
