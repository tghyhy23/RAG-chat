const DocumentService = require("../services/document.service");
const { SuccessResponse } = require("../core/success.response");

class DocumentController {
  uploadDocument = async (req, res, next) => {
    try {
      const metadata = await DocumentService.uploadDocument(req);

      new SuccessResponse({
        message: "Upload & index document success",
        metadata,
      }).send(res);
    } catch (err) {
      next(err);
    }
  };

  list = async (req, res, next) => {
    try {
      const metadata = await DocumentService.list(req);

      new SuccessResponse({
        message: "Get document list success",
        metadata,
      }).send(res);
    } catch (err) {
      next(err);
    }
  };

  readDocument = async (req, res, next) => {
    try {
      const metadata = await DocumentService.readDocument(req);

      new SuccessResponse({
        message: "Get document list success",
        metadata,
      }).send(res);
    } catch (err) {
      next(err);
    }
  };
  searchExtraction = async (req, res, next) => {
    try {
      const metadata = await DocumentService.searchExtraction(req);
      new SuccessResponse({
        message: "Search extraction success",
        metadata,
      }).send(res);
    } catch (err) {
      next(err);
    }
  };
}

module.exports = new DocumentController();
