# Makefile - lege-artis/fourier - Pascal backend (v0.2.1 reference)
# Clarity-first flags (-O1 -CR -Sa). Stage 5 gated v0.5+. NR-1986 Pascal ed.
# License: Apache 2.0

FPC := fpc
FLAGS := -O1 -gl -CR -Sa -vewn

SRC_DIR   := src
TEST_DIR  := tests
BUILD_DIR := build

# OS-aware mkdir/rmdir (KB-038: cmd.exe builtin mkdir rejects -p)
ifeq ($(OS),Windows_NT)
    MKDIR_BUILD := if not exist "$(BUILD_DIR)" mkdir "$(BUILD_DIR)"
    RM_BUILD    := if exist "$(BUILD_DIR)" rmdir /s /q "$(BUILD_DIR)"
    EXE_EXT     := .exe
else
    MKDIR_BUILD := mkdir -p "$(BUILD_DIR)"
    RM_BUILD    := rm -rf "$(BUILD_DIR)"
    EXE_EXT     :=
endif

.PHONY: all build test test-unit test-property test-physics test-golden clean

all: build test

build:
	$(MKDIR_BUILD)
	$(FPC) $(FLAGS) -FU$(BUILD_DIR) -FE$(BUILD_DIR) $(SRC_DIR)/dft_kernel.pas

test: test-unit test-property test-physics test-golden

test-unit: build
	$(FPC) $(FLAGS) -Fu$(BUILD_DIR) -FU$(BUILD_DIR) -FE$(BUILD_DIR) $(TEST_DIR)/test_dft_unit.pas
	$(BUILD_DIR)/test_dft_unit$(EXE_EXT)

test-property: build
	$(FPC) $(FLAGS) -Fu$(BUILD_DIR) -FU$(BUILD_DIR) -FE$(BUILD_DIR) $(TEST_DIR)/test_dft_property.pas
	$(BUILD_DIR)/test_dft_property$(EXE_EXT)

test-physics: build
	$(FPC) $(FLAGS) -Fu$(BUILD_DIR) -FU$(BUILD_DIR) -FE$(BUILD_DIR) $(TEST_DIR)/test_dft_physics.pas
	$(BUILD_DIR)/test_dft_physics$(EXE_EXT)

test-golden: build
	$(FPC) $(FLAGS) -Fu$(BUILD_DIR) -FU$(BUILD_DIR) -FE$(BUILD_DIR) $(TEST_DIR)/test_dft_golden.pas
	$(BUILD_DIR)/test_dft_golden$(EXE_EXT)

clean:
	$(RM_BUILD)
