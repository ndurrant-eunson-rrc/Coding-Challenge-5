import { Request, Response } from "express";
import * as resourceService from "../services/resourceService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

/**
 * Returns the health status of the API.
 * @param req - Express request object
 * @param res - Express response object
 */
export const healthCheck = (req: Request, res: Response): void => {
    res.status(HTTP_STATUS.OK).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
};

/**
 * Get Resource by id
 *
 * @param req - The request object
 * @param res - The response object
 */
export function getResource(req: Request, res: Response): void {
    const id = Number(req.params.id);
    const resource = resourceService.getResourceById(id);
    if (!resource) {
        res.status(HTTP_STATUS.NOT_FOUND).json({
            message: "Resource not found",
        });
        return;
    }
    res.status(HTTP_STATUS.OK).json({
        message: "Resource retrieved",
        data: resource,
    });
}

/**
 * Create Resource
 *
 * @param req - The request object
 * @param res - The response object
 */
export function createResource(req: Request, res: Response): void {
    const { title, type, url, description } = req.body;
    if (!title) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: title",
        });
        return;
    }
    if (!type) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: type",
        });
        return;
    }
    if (!url) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: url",
        });
        return;
    }
    const newResource = resourceService.createResource({
        title,
        type,
        url,
        description,
    });
    res.status(HTTP_STATUS.CREATED).json({
        message: "Resource created",
        data: newResource,
    });
}