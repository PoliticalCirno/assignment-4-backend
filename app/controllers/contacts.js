let ContactModel = require('../models/contacts');

module.exports.getUser = async function (req, res, next) {
  try {
    let contact = await ContactModel.findOne({ _id: req.params.id });

    res.json(contact);

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.create = async function (req, res, next) {
  try {

    let contact = req.body;

    let result = await ContactModel.create(contact);
    console.log(result);

    res.status(200);
    res.json(
      {
        success: true,
        message: "User created successfully."
      }
    );

  } catch (error) {
    console.log(error);
    next(error);
  }

}

module.exports.getAll = async function (req, res, next) {
  try {
    let list = await ContactModel.find();

    res.json(list);
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.update = async function (req, res, next) {
  try {
    let updatedProject = ContactModel(req.body);
    updatedProject._id = req.params.id;
    let result = await ContactModel.updateOne({ _id: req.params.id }, updatedProject);
    console.log(result);

    if (result.modifiedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "User updated successfully."
        }
      );
    } else {
      throw new Error('User not updated. Are you sure it exists?')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}


module.exports.remove = async function (req, res, next) {
  try {
    let result = await ContactModel.deleteOne({ _id: req.params.id });
    console.log(result);

    if (result.deletedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "Project deleted successfully."
        }
      );
    } else {
      throw new Error('User not deleted. Bayle\'s dread be showering upon thy tarnished soul.')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.removeAll = async function (req, res, next) {
  try {
    let result = await ContactModel.deleteMany();
    console.log(result);

    if (result.deletedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "User deleted successfully."
        }
      );
    } else {
      throw new Error('User not deleted. Are you sure it exists?')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}