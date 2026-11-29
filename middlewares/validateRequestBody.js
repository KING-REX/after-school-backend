function validateRequestBody(schema) {
  return (req, res, next) => {
    console.log("Request body in validate method:");
    console.log(req.body);
    if (!schema) throw new Error("Schema is missing!");

    if (!req.body) throw new Error("Request body empty!");

    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: "Invalid arguments!",
        issues: result.error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message })),
      });
    }

    req.body = result.data;
    next();
  };
}

module.exports = validateRequestBody;
