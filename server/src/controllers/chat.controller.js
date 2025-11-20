const ChatService = require("../services/chat.service");
const { SuccessResponse } = require("../core/success.response");

class ChatController {
  chatWithDocument = async (req, res, next) => {
    try {
      console.log("📩 /chat/groq body:", req.body); 
      const { docId, message } = req.body;

      if (!docId || !message) {
        return res.status(400).json({
          success: false,
          message: "docId and message are required",
        });
      }

      const result = await ChatService.chatWithDocument(docId, message);

      new SuccessResponse({
        message: "Chat with document success",
        metadata: result,
      }).send(res);
    } catch (err) {
      console.error("❌ Chat error:", err);
      next(err);
    }
  };
}

module.exports = new ChatController();
