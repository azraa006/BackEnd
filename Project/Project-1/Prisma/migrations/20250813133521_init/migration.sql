-- CreateTable
CREATE TABLE "public"."Student" (
    "roll_no" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "std" INTEGER NOT NULL,
    "dob" TEXT NOT NULL,
    "gender" TEXT NOT NULL,

    CONSTRAINT "Student_pkey" PRIMARY KEY ("roll_no")
);
