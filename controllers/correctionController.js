const { autocorrectSentence } = require("../services/autocorrectService");

exports.correctText = (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const corrected = autocorrectSentence(text);

  res.json({
    input: text,
    corrected: corrected,
  });
};
