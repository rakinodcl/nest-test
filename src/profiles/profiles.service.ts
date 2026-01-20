import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Brianna Watts',
      description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass on`,
    },
    {
      id: randomUUID(),
      name: 'Jasper Quinn',
      description: `Seeking a partner for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass on`,
    },
    {
      id: randomUUID(),
      name: 'Leo Park',
      description: `You think to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass on`,
    },
  ];

  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    const profile = this.profiles.find((prof) => {
      return prof.id === id;
    });
    return profile;
  }

  createOne(createProfileDto: CreateProfileDto) {
    const id = randomUUID();

    const newProfile = { id, ...createProfileDto };

    this.profiles = [...this.profiles, newProfile];

    return {
      message: 'Profile Created',
      profile: newProfile,
    };
  }

  update(id: string, updateProfileDto: UpdateProfileDto) {
    const matchingProfile = this.profiles.find(
      (existingProfile) => existingProfile.id === id,
    );

    if (!matchingProfile) return {};

    matchingProfile.name = updateProfileDto.name;
    matchingProfile.description = updateProfileDto.description;

    return matchingProfile;
  }
}
