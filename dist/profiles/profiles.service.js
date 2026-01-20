"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let ProfilesService = class ProfilesService {
    profiles = [
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'Brianna Watts',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass on`,
        },
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'Jasper Quinn',
            description: `Seeking a partner for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass on`,
        },
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'Leo Park',
            description: `You think to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass on`,
        },
    ];
    findAll() {
        return this.profiles;
    }
    findOne(id) {
        const profile = this.profiles.find((prof) => {
            return prof.id === id;
        });
        return profile;
    }
    createOne(createProfileDto) {
        const id = (0, crypto_1.randomUUID)();
        const newProfile = { id, ...createProfileDto };
        this.profiles = [...this.profiles, newProfile];
        return {
            message: 'Profile Created',
            profile: newProfile,
        };
    }
    update(id, updateProfileDto) {
        const matchingProfile = this.profiles.find((existingProfile) => existingProfile.id === id);
        if (!matchingProfile)
            return {};
        matchingProfile.name = updateProfileDto.name;
        matchingProfile.description = updateProfileDto.description;
        return matchingProfile;
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)()
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map