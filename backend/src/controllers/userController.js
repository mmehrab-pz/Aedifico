const bcrypt = require('bcrypt');
const prisma = require('../lib/prisma');

// Public user fields
const publicUserFields = {
    id: true,
    firstName: true,
    lastName: true,
    username: true,
    email: true,
    createdAt: true
};

// Validate email
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Validate user input
const validateUserInput = (body, { partial = false } = {}) => {
    const errors = {};

    const allowedFields = [
        'firstName',
        'lastName',
        'username',
        'email',
        'password'
    ];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {
            body: {},
            errors: {
                body: 'Request body must be a JSON object'
            }
        };
    }

    const input = {};

    // Check unknown fields
    for (const field of Object.keys(body)) {
        if (!allowedFields.includes(field)) {
            errors[field] = 'This field is not allowed';
        }
    }

    // Check required fields and data types
    for (const field of allowedFields) {
        const value = body[field];

        if (value === undefined) {
            if (!partial) {
                errors[field] = 'This field is required';
            }

            continue;
        }

        if (typeof value !== 'string') {
            errors[field] = 'Must be a string';
            continue;
        }

        // Password must not be trimmed
        const normalizedValue =
            field === 'password' ? value : value.trim();

        if (normalizedValue.length === 0) {
            errors[field] = 'Cannot be empty';
            continue;
        }

        input[field] =
            field === 'email'
                ? normalizedValue.toLowerCase()
                : normalizedValue;
    }

    // First name validation
    if (input.firstName !== undefined) {
        if (input.firstName.length > 50) {
            errors.firstName = 'Must be 50 characters or fewer';
        }
    }

    // Last name validation
    if (input.lastName !== undefined) {
        if (input.lastName.length > 50) {
            errors.lastName = 'Must be 50 characters or fewer';
        }
    }

    // Username validation
    if (input.username !== undefined) {
        if (input.username.length < 3 || input.username.length > 30) {
            errors.username = 'Must be between 3 and 30 characters';
        } else if (!/^[a-zA-Z0-9_]+$/.test(input.username)) {
            errors.username =
                'Can contain only letters, numbers, and underscores';
        }
    }

    // Email validation
    if (input.email !== undefined && !isValidEmail(input.email)) {
        errors.email = 'Must be a valid email address';
    }

    // Password validation
    if (input.password !== undefined) {
        if (input.password.length < 8) {
            errors.password = 'Must be at least 8 characters long';
        }
    }

    // PATCH must contain at least one valid field
    if (
        partial &&
        Object.keys(input).length === 0 &&
        Object.keys(errors).length === 0
    ) {
        errors.body = 'At least one field must be provided';
    }

    return {
        body: input,
        errors
    };
};

// Validate user ID
const getValidUserId = (id) => {
    const userId = Number(id);

    return Number.isSafeInteger(userId) && userId > 0
        ? userId
        : null;
};

// Send validation error
const sendValidationError = (res, errors) => {
    return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
    });
};

// Handle Prisma errors
const handlePrismaError = (res, error, fallbackMessage) => {
    console.error('Prisma Error:', error);

    if (error.code === 'P2002') {
        const target = error.meta?.target;

        const fields = Array.isArray(target)
            ? target
            : target
                ? [target]
                : [];

        const errors = {};

        for (const field of fields) {
            errors[field] = `${field} already exists`;
        }

        return res.status(409).json({
            success: false,
            message: 'Unique constraint violation',
            ...(Object.keys(errors).length > 0 && { errors })
        });
    }

    if (error.code === 'P2025') {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    if (error.code === 'P2003') {
        return res.status(409).json({
            success: false,
            message: 'This operation violates a relation constraint'
        });
    }

    return res.status(500).json({
        success: false,
        message: fallbackMessage
    });
};

// Hash password
const hashPassword = async (password) => {
    return await bcrypt.hash(password, 10);
};

// Get all users
const getUser = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: publicUserFields
        });

        return res.status(200).json({
            success: true,
            users
        });

    } catch (error) {
        return handlePrismaError(
            res,
            error,
            'Error fetching users'
        );
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    const id = getValidUserId(req.params.id);

    if (!id) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user ID'
        });
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id },
            select: publicUserFields
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        return handlePrismaError(
            res,
            error,
            'Error fetching user'
        );
    }
};

// Create user
const createUser = async (req, res) => {
    const { body, errors } = validateUserInput(req.body);

    if (Object.keys(errors).length > 0) {
        return sendValidationError(res, errors);
    }

    try {
        const hashedPassword = await hashPassword(body.password);

        const user = await prisma.user.create({
            data: {
                ...body,
                password: hashedPassword
            },
            select: publicUserFields
        });

        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            user
        });

    } catch (error) {
        return handlePrismaError(
            res,
            error,
            'Error creating user'
        );
    }
};

// Update user (PUT)
const updateUser = async (req, res) => {
    const id = getValidUserId(req.params.id);

    if (!id) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user ID'
        });
    }

    const { body, errors } = validateUserInput(req.body);

    if (Object.keys(errors).length > 0) {
        return sendValidationError(res, errors);
    }

    try {
        const hashedPassword = await hashPassword(body.password);

        const user = await prisma.user.update({
            where: { id },
            data: {
                ...body,
                password: hashedPassword
            },
            select: publicUserFields
        });

        return res.status(200).json({
            success: true,
            message: 'User updated successfully',
            user
        });

    } catch (error) {
        return handlePrismaError(
            res,
            error,
            'Error updating user'
        );
    }
};

// Edit user (PATCH)
const editUser = async (req, res) => {
    const id = getValidUserId(req.params.id);

    if (!id) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user ID'
        });
    }

    const { body, errors } = validateUserInput(
        req.body,
        { partial: true }
    );

    if (Object.keys(errors).length > 0) {
        return sendValidationError(res, errors);
    }

    try {
        const updateData = { ...body };

        if (updateData.password !== undefined) {
            updateData.password = await hashPassword(
                updateData.password
            );
        }

        const user = await prisma.user.update({
            where: { id },
            data: updateData,
            select: publicUserFields
        });

        return res.status(200).json({
            success: true,
            message: 'User edited successfully',
            user
        });

    } catch (error) {
        return handlePrismaError(
            res,
            error,
            'Error editing user'
        );
    }
};

// Delete user
const deleteUser = async (req, res) => {
    const id = getValidUserId(req.params.id);

    if (!id) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user ID'
        });
    }

    try {
        await prisma.user.delete({
            where: { id }
        });

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {
        return handlePrismaError(
            res,
            error,
            'Error deleting user'
        );
    }
};

// Export controllers
module.exports = {
    getUser,
    getUserById,
    createUser,
    updateUser,
    editUser,
    deleteUser
};
