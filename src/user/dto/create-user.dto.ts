import { IsBIC, IsBoolean, IsEmail, IsEnum, IsInt, IsOptional, IsPhoneNumber, IsString, IsUrl, Length, Max, MaxLength, Min, MinLength } from "class-validator";

export class CreateUserDto {
     //Name
    @IsString({ message: 'Name must be a string' })
    @MinLength(3, { message: 'Name must be at least 3 characters long' })
    @MaxLength(10, { message: 'Name cannot exceed 10 characters' })
    name: string;
    
    //Email
    @IsString({ message: 'Email must be a string' })
    @IsEmail({},{ message: 'Email must be a valid email address' })
    email: string;
    
    //Password
    @IsString({ message: 'Password must be a string' })
    @MinLength(6, { message: 'Password must be at least 6 characters long' })
    @MaxLength(100, { message: 'Password cannot exceed 100 characters' })
    password: string;
    
    //Role
    @IsString({ message: 'Role must be a string' })
    @IsEnum(['user', 'admin'], { message: 'Role must be either "user" or "admin"' })
    role: string;
    
    //Avatar
    @IsOptional()
    @IsString({ message: 'Avatar must be a string' })
    @IsUrl({}, { message: 'Avatar must be a valid URL ' })
    avatar?: string;

    //Age
    @IsInt()
    @IsOptional()
    @Min(0, { message: 'Age must be a positive number' })
    @Max(100, { message: 'Age cannot exceed 100' })
    age?: number;

    //Phone
    @IsOptional()
    @IsString({ message: 'Phone must be a string' })
    @IsPhoneNumber('DZ', { message: 'Phone must be a valid phone number' })
    phone?: string;

    //Address
    @IsOptional()
    @IsString({ message: 'Address must be a string' })
    address?: string;

    //Active
    @IsOptional()
    @IsBoolean({ message: 'Active must be a boolean value' })
    active?: boolean;

    //Verification Code
    @IsOptional()
    @IsString({ message: 'Verification code must be a string' })
    @Length(6, 6, { message: 'Verification code must be exactly 6 characters long' })
    verification_code?: string;

    //Gender
    @IsOptional()
    @IsString({ message: 'Gender must be a string' })
    @IsEnum(['male', 'female'], { message: 'Gender must be either "male" or "female"' })
    gender?: string;
} 
