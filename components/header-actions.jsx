"use client"



import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { LayoutDashboard, StarIcon, StarsIcon, ChevronDown, FileText, GraduationCap, PenBox } from "lucide-react";

const HeaderActions = () => {
    return (
        <div className="flex items-center space-x-2">
            <SignedIn>
                <Link href={"/dashboard"}>
                    <Button variant="outline">
                        <LayoutDashboard className="h-4 w-4" />
                        <span className="hidden md:block">
                            Industry Insights
                        </span>
                    </Button>
                </Link>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button>
                            <StarsIcon className="h-4 w-4" />
                            <span className="hidden md:block">Growth Tools</span>
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>
                            <Link href="/resume" className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                <span>Build resume</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href="/ai-cover-letter" className="flex items-center gap-2">
                                <PenBox className="h-4 w-4" />
                                Cover Letter
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href="/interview" className="flex items-center gap-2">
                                <GraduationCap className="h-4 w-4" />
                                Interview Prep
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SignedIn>
            <SignedOut>
                <SignInButton>
                    <Button variant="outline">
                        Sign In
                    </Button>
                </SignInButton>
            </SignedOut>
            <SignedIn>
                <UserButton
                    appearance={{
                        elements:{
                            avatarBox: "w-10 h-10",
                            userButtonPopoverCard: "shadow-xl",
                            userPreviewMainIdentifier: "font-semibold",
                        },
                    }}
                    afterSignOutUrl="/"
                />
            </SignedIn>
        </div>
    )
}

export default HeaderActions;