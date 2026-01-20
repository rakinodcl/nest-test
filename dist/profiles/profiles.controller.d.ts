import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
export declare class ProfilesController {
    private ProfilesService;
    constructor(ProfilesService: ProfilesService);
    findAll(): {
        id: `${string}-${string}-${string}-${string}-${string}`;
        name: string;
        description: string;
    }[];
    findOne(id: string): {
        id: `${string}-${string}-${string}-${string}-${string}`;
        name: string;
        description: string;
    } | undefined;
    create(createProfileDto: CreateProfileDto): {
        message: string;
        profile: {
            name: string;
            description: string;
            id: `${string}-${string}-${string}-${string}-${string}`;
        };
    };
    update(id: string, updateProfileDto: UpdateProfileDto): {};
    remove(id: string): void;
}
