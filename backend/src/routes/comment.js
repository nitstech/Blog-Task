const router = require("express").Router();
const Comment = require("../models/Comment");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
    const comment = await
    Comment.create({
        ...req.body,
        user: req.user.id
    });
    res.json(comment);
});

router.delete("/:id", auth, async (req, res) => {
    const comment = await
    Comment.FindById(req.params.id);

    if (comment.user.toString() !== req.user.id)
        return res.status(403).json({ msg: "Not allowed"});
    
    await comment.deleteOne();
    res.json({ msg: "Deleted"});
});

module.exports = router;